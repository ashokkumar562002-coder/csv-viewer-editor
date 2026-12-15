const fileInput = document.getElementById("file-input");
const browseButton = document.getElementById("browse-btn");
const dropZone = document.getElementById("drop-zone");
const hero = document.getElementById("hero");
const workspace = document.getElementById("workspace");
const belowContent = document.getElementById("below-content");
const fileNameElement = document.getElementById("file-name");
const fileMeta = document.getElementById("file-meta");
const tableHead = document.getElementById("table-head");
const tableBody = document.getElementById("table-body");
const searchInput = document.getElementById("search-input");
const rowCount = document.getElementById("row-count");
const notice = document.getElementById("notice");
const emptyResults = document.getElementById("empty-results");
const exportButton = document.getElementById("export-btn");
const exportMenu = document.getElementById("export-menu");
const undoButton = document.getElementById("undo-btn");
const clearButton = document.getElementById("clear-btn");
const editStatus = document.getElementById("edit-status");

let headers = [];
let rows = [];
let filteredIndexes = [];
let originalRows = [];
let history = [];
let fileName = "data.csv";
let sortState = { column: -1, direction: 1 };
let delimiter = ",";
let editedCells = new Set();

function parseDelimited(text, separator) {
  const result = [];
  let row = [];
  let value = "";
  let quoted = false;

  for (let i = 0; i < text.length; i += 1) {
    const char = text[i];
    const next = text[i + 1];

    if (char === '"') {
      if (quoted && next === '"') {
        value += '"';
        i += 1;
      } else {
        quoted = !quoted;
      }
    } else if (char === separator && !quoted) {
      row.push(value);
      value = "";
    } else if ((char === "\n" || char === "\r") && !quoted) {
      if (char === "\r" && next === "\n") i += 1;
      row.push(value);
      if (row.some((cell) => cell !== "")) result.push(row);
      row = [];
      value = "";
    } else {
      value += char;
    }
  }

  row.push(value);
  if (row.some((cell) => cell !== "")) result.push(row);
  return result;
}

function detectDelimiter(text) {
  const sample = text.split(/\r?\n/).slice(0, 8).join("\n");
  const candidates = [",", "\t", ";", "|"];
  let best = ",";
  let bestScore = -1;

  candidates.forEach((candidate) => {
    const parsed = parseDelimited(sample, candidate);
    const widths = parsed.map((line) => line.length);
    const width = Math.max(...widths, 0);
    const consistency = widths.length ? widths.filter((item) => item === width).length / widths.length : 0;
    const score = width > 1 ? width * consistency : 0;
    if (score > bestScore) {
      bestScore = score;
      best = candidate;
    }
  });

  return best;
}

function decodeText(buffer) {
  const bytes = new Uint8Array(buffer);
  let encoding = "utf-8";

  if (bytes[0] === 0xff && bytes[1] === 0xfe) {
    encoding = "utf-16le";
  } else if (bytes[0] === 0xfe && bytes[1] === 0xff) {
    encoding = "utf-16be";
  } else if (!(bytes[0] === 0xef && bytes[1] === 0xbb && bytes[2] === 0xbf)) {
    try {
      return new TextDecoder("utf-8", { fatal: true }).decode(buffer);
    } catch {
      encoding = "windows-1252";
    }
  }

  return new TextDecoder(encoding).decode(buffer);
}

function showNotice(message, type = "warning") {
  notice.textContent = message;
  notice.className = type === "error" ? "notice error" : "notice";
  notice.hidden = false;
}

function hideNotice() {
  notice.hidden = true;
  notice.textContent = "";
}

function createRows(parsed) {
  const sourceHeaders = parsed[0] || [];
  headers = sourceHeaders.map((header, index) => header.trim() || `Column ${index + 1}`);
  rows = parsed.slice(1).map((line) => {
    const record = {};
    headers.forEach((header, index) => {
      record[header] = line[index] ?? "";
    });
    return record;
  });

  if (!headers.length) {
    headers = ["Column 1"];
  }

  originalRows = rows.map((row) => ({ ...row }));
  history = [];
  editedCells = new Set();
  sortState = { column: -1, direction: 1 };
  filteredIndexes = rows.map((_, index) => index);
}

async function openFile(file) {
  if (!file) return;
  hideNotice();

  try {
    const buffer = await file.arrayBuffer();
    const text = decodeText(buffer).replace(/^\uFEFF/, "");
    delimiter = detectDelimiter(text);
    const parsed = parseDelimited(text, delimiter);

    if (!parsed.length) {
      showNotice("This file is empty or does not contain readable delimited data.", "error");
      return;
    }

    fileName = file.name;
    createRows(parsed);
    fileNameElement.textContent = fileName;
    fileMeta.textContent = `${rows.length.toLocaleString()} rows · ${headers.length.toLocaleString()} columns`;
    hero.hidden = true;
    belowContent.hidden = true;
    workspace.hidden = false;
    clearButton.disabled = false;
    searchInput.value = "";
    renderTable();

    if (parsed.length === 1) {
      showNotice("Only a header row was found. There are no data rows in this file.");
    }
  } catch (error) {
    showNotice("The file could not be opened. Please try another CSV or text file.", "error");
  }
}

function getCellKey(rowIndex, header) {
  return `${rowIndex}::${header}`;
}

function updateEditStatus() {
  const count = editedCells.size;
  undoButton.disabled = history.length === 0;
  editStatus.textContent = count ? `${count} edited cells` : "No unsaved changes";
  editStatus.classList.toggle("has-edits", count > 0);
}

function saveHistory(rowIndex, header, oldValue) {
  history.push({ rowIndex, header, oldValue });
  if (history.length > 100) history.shift();
  updateEditStatus();
}

function updateCell(rowIndex, header, value) {
  const oldValue = rows[rowIndex][header];
  if (oldValue === value) return;

  saveHistory(rowIndex, header, oldValue);
  rows[rowIndex][header] = value;

  const originalValue = originalRows[rowIndex]?.[header] ?? "";
  const key = getCellKey(rowIndex, header);

  if (value === originalValue) {
    editedCells.delete(key);
  } else {
    editedCells.add(key);
  }

  updateEditStatus();
}

function getVisibleIndexes() {
  const query = searchInput.value.trim().toLowerCase();
  let indexes = rows.map((_, index) => index);

  if (query) {
    indexes = indexes.filter((index) => headers.some((header) => String(rows[index][header] ?? "").toLowerCase().includes(query)));
  }

  if (sortState.column >= 0) {
    const header = headers[sortState.column];
    indexes.sort((a, b) => {
      const first = String(rows[a][header] ?? "").toLowerCase();
      const second = String(rows[b][header] ?? "").toLowerCase();
      return first.localeCompare(second, undefined, { numeric: true, sensitivity: "base" }) * sortState.direction;
    });
  }

  return indexes;
}

function renderTable() {
  filteredIndexes = getVisibleIndexes();
  tableHead.innerHTML = "";
  tableBody.innerHTML = "";

  const headerRow = document.createElement("tr");
  const numberHeader = document.createElement("th");
  numberHeader.textContent = "#";
  headerRow.appendChild(numberHeader);

  headers.forEach((header, columnIndex) => {
    const th = document.createElement("th");
    const button = document.createElement("button");
    button.type = "button";
    button.className = "header-button";

    const title = document.createElement("span");
    title.textContent = header;

    const mark = document.createElement("span");
    mark.className = "sort-mark";
    mark.textContent = sortState.column === columnIndex ? (sortState.direction === 1 ? "↑" : "↓") : "↕";

    button.append(title, mark);
    button.addEventListener("click", () => {
      if (sortState.column === columnIndex) {
        sortState.direction *= -1;
      } else {
        sortState = { column: columnIndex, direction: 1 };
      }
      renderTable();
    });

    th.appendChild(button);
    headerRow.appendChild(th);
  });

  tableHead.appendChild(headerRow);

  const fragment = document.createDocumentFragment();

  filteredIndexes.forEach((rowIndex, visibleIndex) => {
    const tr = document.createElement("tr");
    const numberCell = document.createElement("th");
    numberCell.textContent = String(rowIndex + 1);
    tr.appendChild(numberCell);

    headers.forEach((header) => {
      const td = document.createElement("td");
      const input = document.createElement("input");
      const key = getCellKey(rowIndex, header);

      input.type = "text";
      input.className = "cell-input";
      input.value = rows[rowIndex][header] ?? "";
      input.setAttribute("aria-label", `${header}, row ${rowIndex + 1}`);
      input.title = input.value;

      if (editedCells.has(key)) td.classList.add("edited");

      input.addEventListener("change", () => {
        updateCell(rowIndex, header, input.value);
        td.classList.toggle("edited", editedCells.has(key));
        input.title = input.value;
      });

      input.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
          event.preventDefault();
          input.blur();
        }
      });

      td.appendChild(input);
      tr.appendChild(td);
    });

    fragment.appendChild(tr);
  });

  tableBody.appendChild(fragment);
  rowCount.textContent = `${filteredIndexes.length.toLocaleString()} of ${rows.length.toLocaleString()} rows`;
  emptyResults.hidden = filteredIndexes.length !== 0;
  document.getElementById("table-scroll").hidden = filteredIndexes.length === 0;
  updateEditStatus();
}

function undoChange() {
  const last = history.pop();
  if (!last) return;

  rows[last.rowIndex][last.header] = last.oldValue;
  const key = getCellKey(last.rowIndex, last.header);
  const originalValue = originalRows[last.rowIndex]?.[last.header] ?? "";

  if (rows[last.rowIndex][last.header] === originalValue) {
    editedCells.delete(key);
  } else {
    editedCells.add(key);
  }

  renderTable();
}

function escapeCsv(value) {
  const text = String(value ?? "");
  return /[",\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

function exportCsv() {
  const lines = [headers.map(escapeCsv).join(delimiter)];
  filteredIndexes.forEach((index) => {
    lines.push(headers.map((header) => escapeCsv(rows[index][header])).join(delimiter));
  });
  return "\uFEFF" + lines.join("\r\n");
}

function exportJson() {
  return JSON.stringify(filteredIndexes.map((index) => {
    const record = {};
    headers.forEach((header) => {
      record[header] = rows[index][header];
    });
    return record;
  }), null, 2);
}

function downloadFile(content, extension, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  const baseName = fileName.replace(/\.[^.]+$/, "") || "data";

  link.href = url;
  link.download = `${baseName}-edited.${extension}`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function closeFile() {
  rows = [];
  headers = [];
  originalRows = [];
  filteredIndexes = [];
  history = [];
  editedCells = new Set();
  workspace.hidden = true;
  hero.hidden = false;
  belowContent.hidden = false;
  clearButton.disabled = true;
  fileInput.value = "";
  hideNotice();
}

browseButton.addEventListener("click", () => fileInput.click());

fileInput.addEventListener("change", () => {
  const file = fileInput.files[0];
  openFile(file);
  fileInput.value = "";
});

searchInput.addEventListener("input", renderTable);
undoButton.addEventListener("click", undoChange);
clearButton.addEventListener("click", closeFile);

exportButton.addEventListener("click", () => {
  exportMenu.hidden = !exportMenu.hidden;
});

exportMenu.addEventListener("click", (event) => {
  const action = event.target.dataset.export;
  if (!action) return;

  if (action === "csv") {
    downloadFile(exportCsv(), "csv", "text/csv;charset=utf-8");
  } else {
    downloadFile(exportJson(), "json", "application/json;charset=utf-8");
  }

  exportMenu.hidden = true;
});

document.addEventListener("click", (event) => {
  if (!event.target.closest(".export-wrap")) exportMenu.hidden = true;
});

document.addEventListener("keydown", (event) => {
  if (event.key === "/" && !workspace.hidden && document.activeElement !== searchInput) {
    event.preventDefault();
    searchInput.focus();
  }

  if (event.key === "Escape") exportMenu.hidden = true;
});

["dragenter", "dragover"].forEach((eventName) => {
  window.addEventListener(eventName, (event) => {
    if (event.dataTransfer?.types.includes("Files")) {
      event.preventDefault();
      dropZone.classList.add("drag-active");
    }
  });
});

["dragleave", "drop"].forEach((eventName) => {
  window.addEventListener(eventName, (event) => {
    if (eventName === "drop") {
      event.preventDefault();
      const file = event.dataTransfer?.files?.[0];
      if (file) openFile(file);
    }
    dropZone.classList.remove("drag-active");
  });
});
