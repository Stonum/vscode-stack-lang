**Changelog**
===============
**v0.8.6 - 2026-12-04**
------------------------------------
* **Changed**:
   + update the bundled language server to v0.8.5
   + move existing SQL conversion logic from the VS Code client to the language server while preserving command IDs, keybindings, selection handling and `namespace` / `dollar` arguments
* **Added**:
   + access to the existing PostgreSQL, MS SQL and field-name conversions through editor code actions
* **Fixed**:
   + skip SQL conversion edits when the document changes before the server response is applied

**v0.8.5 - 2026-12-01**
------------------------------------
* **Changed**:
   + update the bundled language server to v0.8.4
   + display workspace initialization through built-in LSP progress
   + use server-managed file watchers and built-in CodeLens navigation
* **Fixed**:
   + restore embedded SQL highlighting in tagged template strings while preserving interpolation, including in dynamic table references and SQL comments
   + align Stack operator highlighting with the parser
   + keep the workspace index up to date when closed files are created, changed or deleted
   + respect initial workspace folders and the legacy root URI
   + format code at the cursor when the formatting range is empty
   + return hover content as a single Markdown string
   + use consistent CodeLens navigation commands for symbols and resource handlers
   + mlang: resolve instance methods on variables initialized by class constructor calls

**v0.8.4 - 2026-11-17**
------------------------------------
* **Fixed**:
   + mlang: restore spaces after commas between constructor parameters
   + mlang: prevent embedded SQL and multiline strings in call arguments, arrays and object members from accumulating extra indentation on repeated formatting

**v0.8.3 - 2026-10-23**
------------------------------------
* **Fixed**:
   + extension icon resized to meet Marketplace requirements

**v0.8.2 - 2026-10-23**
------------------------------------
* **Added**:
   + SQL: parsing and formatting of DDL statements and PL/pgSQL bodies (`DO`, `CREATE FUNCTION`), more Postgres syntax
* **Fixed**:
   + SQL: error recovery, `.sql` formatting in the LSP and various line wrapping issues

**v0.8.1 - 2026-10-05**
------------------------------------
* **Fixed**:
   + server crash (infinite recursion) when a variable is assigned from a call of its own member
   + false "wrong number of arguments" warning for calls with spread arguments
   + spurious hover on handler event labels in `.hdl` files

**v0.8.0 - 2026-09-30**
------------------------------------
* **Added**:
   + navigation between `.rx` resources and `.hdl`/`.prg` handlers: go to definition, find references, hover and code lenses for selects, API browsers and their handler functions
   + go to definition and hover for mlang functions called from API browser expressions in `.rx` files
* **Fixed**:
   + word-based suggestions restored for stack files by default (VS Code 1.138 turned them off when an inline completion provider is active)
* **Performance**:
   + open documents share their semantic model with the workspace index instead of being re-parsed on every change
   + lint runs in a single pass with the core index built once and the project index updated per file; diagnostics are published outside the document lock and superseded versions are skipped
   + embedded SQL detection no longer builds a syntax tree and skips subtrees without SQL keywords
   + faster semantic tokens (line index built once, only the requested range is walked) and code lenses (resource links indexed by name)
   + workspace folders and ini path are taken from `initialize`; open documents are refreshed after workspace warm-up

**v0.7.2 - 2026-09-21**
------------------------------------
* **Added**:
   + warning on calls to functions, classes and methods marked `@deprecated`
* **Fixed**:
   + highlighting of numeric and quoted keys in object literals
   + report (`.rpt`) parsing no longer drops the rest of the file after a malformed section; recovery skips ahead to the next report

**v0.7.1 - 2026-09-11**
------------------------------------
* **Fixed**:
   + embedded SQL formatting now picks a flat vs. wrapped rendering based on the actual available width at print time, instead of always reformatting at the narrower width
   + call arguments packed onto shared lines (instead of one per line) when the call is the value of an assignment and its arguments are simple

**v0.7.0 - 2026-09-11**
------------------------------------
* **Added**:
   + support for `.rx`/`.xdic` (XML) files: syntax highlighting, parsing, formatting, document outline, and lint rules (duplicate attributes, duplicate sibling elements)

**v0.6.2 - 2026-09-03**
------------------------------------
* **Added**:
   + diagnostics: unclosed `{`/`}` now pinpointed at the likely edit site (the opening brace or its header line) instead of collapsing to end-of-file or a distant stray `}`
   + diagnostics for missing/unbalanced closing parentheses and brackets (`)`, `]`)

**v0.6.1 - 2026-09-02**
------------------------------------
* **Added**:
   + syntax highlighting for mlang array/object destructuring
   + array/object destructuring assignment (`@[a, b] = arr`, `@{a, b} = obj`, with rest elements and holes) [#7](https://github.com/Stonum/stack-lang/issues/7)
* **Fixed**:
   + compact formatting for INSERT VALUES containing named (`:name`) parameters, instead of forcing every value onto its own line
   + spurious "Internal error" log spam for documents with unrecognized file extensions
   + workspace symbol index now matches `.hdl`/`.prg` extensions case-insensitively [#24](https://github.com/Stonum/stack-lang/issues/24)
   + a codegen bug producing double-suffixed token names, and missing `in`/`include`/`в` keyword alternations

**v0.6.0 - 2026-08-31**
------------------------------------
* **Added**:
   + `.sql` files are now handled by the language server (formatting, diagnostics, psql/mssql conversion commands)
   + SQL formatting for embedded queries: any string (or string-concatenation) literal whose content actually parses as SQL is now recognized and formatted, no longer gated on the name of the call it's passed to
   + dialect-aware SQL parsing/formatting covering Postgres and MSSQL syntax
   + syntax highlighting for object keys and object binding elements
* **Fixed**:
   + a range of SQL and mlang formatting edge cases (list wrapping/packing, and/or chain wrapping, comment placement, multiline concatenation, quote conflicts)

**v0.5.0 - 2026-07-08**
------------------------------------
* **Added**:
   + diagnostics: flag calls to functions with the wrong number of arguments, empty `if (...);` statements (stray semicolon swallowing the intended body), and stray conditions right after `else` (`else (cond) ...` instead of `else if (cond) ...`)
   + template string literals via the `t`/`т` prefix, alongside the existing constant literals (`k`/`к`)
   + smart formatting for chained string-method calls
   + context-aware call argument breaking when a call is the right-hand side of an assignment
   + unquoting object keys that are valid identifiers during formatting
   + compact formatting for simple\short call arguments
   + string hightlight with {} \ ${} symbols
* **Fixed**:
   + empty symbol names (e.g. anonymous members) now render as a single space instead of an empty string, avoiding invalid entries in outline and hover

**v0.4.3 - 2026-06-15**
------------------------------------
* **Fixed**:
   + in some cases, there may be a crash, for example, when `var xxx = xxx()` is used
* **Changed**:
   + removed spaces between brackets in object literals

**v0.4.2 - 2026-04-21**
------------------------------------
* **Fixed**:
   + super class refs
* **Changed**:
   + format break and continue keywords

**v0.4.1 - 2026-04-10**
------------------------------------
* **Added**:
   + completion for class static variables
   + semantic info for all class props ( hover, goto )
   + command for mssql queries
* **Changed**:
   + formatting rules

**v0.4.0 - 2026-03-23**
------------------------------------
* **Added**:
   + class object members completion
   + class object member  hover
   + snippets for try\catch and database session
   + analyze parameters count when going to definition
* **Fixed**:
   + allowed any characters in the report name
* **Changed**:
   + log format

**v0.3.8 - 2026-02-13**
------------------------------------
* **Fixed**:
   + format report section [#113](https://github.com/Stonum/stack-lang/issues/119)
   + format short date literal like `00.00.00` [#119](https://github.com/Stonum/stack-lang/issues/119)
   + syntax highlighting [#121](https://github.com/Stonum/stack-lang/issues/119)

**v0.3.7 - 2025-12-11**
------------------------------------
* **Fixed**:
   + init from settings file

**v0.3.6 - 2025-12-11**
------------------------------------
* **Added**:
   + added dollar when convert sql files from psql syntax
* **Fixed**:
   + formatting annotations
   + excaped some characters in the definition description
   + convert from\to mssql syntax
* **Changed**:
   + description of definitions. keywords are now displayed as in the code
   + single format for code functions
   + some optimizations when reading files in a directory

**v0.3.5 - 2025-11-14**
------------------------------------
* **Fixed**:
   + syntax highlighting for comments with quotes
   + temporarily format the query arguments "as is"

**v0.3.4 - 2025-10-15**
------------------------------------
* **Added**:
   + handlers in workspace symbols
   + code symbol for events in handler
   + symbol references
   + support keywords ( classof, instanceof, static )
* **Fixed**:
   + definition for class declaration
   + parsing expressions with variable `k`. for example `k++`
   + invalid syntax highlighting when document was changed

**v0.3.3 - 2025-09-18**
------------------------------------
* **Added**:
   + go to symbol in workspace ( `Ctrl` + `T` as default )
* **Fixed**:
   + syntax highlighting rules

**v0.3.2 - 2025-09-16**
------------------------------------
* **Fixed**:
   + format comments for `if`, `while`, `forall` statements
   + format empty cache block statement
   + syntax highlighting rules

**v0.3.1 - 2025-08-22**
------------------------------------
* **Fixed**:
   + returned the function backlight

**v0.3.0 - 2025-08-22**
------------------------------------
* **Added**:
   + core definitions
   + support inline functions
* **Fixed**:
   + finding definition with incorrect case usage
   + corrected syntax highlighting rules

**v0.2.8 - 2025-08-04**
------------------------------------
* **Added**:
   + little optimizations
   + command to replace `[]` for ""
   + goto and hover for super class
* **Fixed**:
   + support en version "к" keyword
* **Changed**:
   + workspace initialization and logs

**v0.2.7 - 2025-07-09**
------------------------------------
* **Fixed**:
   + crash where hovering element end of file
* **Changed**:
   + downgrade ubuntu version for linux binaries
   + keybinding for psql toggle has been replaced with ctrl+shift+r


**v0.2.6 - 2025-07-02**
------------------------------------
* **Added**:
   + constructors for class information
   + code lens for report sections (report name ) and class methods ( class name )
* **Fixed**:
   + convert to lowercase keywords: `ложь`, `истина` and `нуль`
   + parsing nested folders from stack.ini path only with `**` pattern
   + removed parsing `.hdl` files as startup


**v0.2.5 - 2025-06-27**
------------------------------------
* **Added**:
   + class information for class member definition
* **Fixed**:
   + insertion of  parentheses when formatting. for example `x & 2 == 0`


**v0.2.4 - 2025-06-18**
------------------------------------
* **Added**:
   + support report files ( parsing, formatting, etc )
* **Fixed**:
   + insertion of parentheses for the initializer has been removed. for exanple: `var x = x1 = x2 = x3 = 0;`
   + search for an identifier that has leading comments


**v0.2.3 - 2025-05-21**
------------------------------------
* **Fixed**:
   + go to definition for functions and classes


**v0.2.2 - 2025-05-20**
------------------------------------
* **Added**:
   + some code snippets
   + normlizing keyword cases when formatting
   + go to definition for methods

* **Changed**:
   + change the line width from 120 to 150

* **Fixed**:
   + formatting comments


**v0.2.0 - 2025-05-07**
------------------------------------
* **Added**:
   + document and range formatting

* **Changed**:
   + moved status bar on left side

* **Fixed**:
   + parsing a time literal like `24:00`
   + parsing a function declaration like `func Object.Subject_API() {}`


**v0.1.5 - 2025-03-20**
------------------------------------

* **Fixed**:
   + start linux server
   + selection range for definition
   + remove parsing for report files

**v0.1.4 - 2025-03-18**
------------------------------------

* **Fixed**:
   + go to some definitions
   + styling documentation

* **Feat**:
   + add support "входитв" keyword

**v0.1.2 - 2025-03-17**
------------------------------------

* **Fixed**:
   + moving on to definitions
   + hover description

**v0.1.1 - 2025-03-14**
------------------------------------

* **Fixed**:
   + fix server

**v0.1.0 - 2025-03-14**
------------------------------------

* **Improved**:
   + improve parsing performance
* **Added**:
   + displaying all diagnostics

**v0.0.6 - 2024-10-30**
------------------------------------

* **Added**:
   + linux support


**v0.0.5 - 2024-10-28**
------------------------------------

* **Improved**:
   + definitions parsing speed


**v0.0.4 - 2024-10-17**
------------------------------------

* **Fixed**:
   + `int~[]~` converted to `int[]`


**v0.0.3 - 2024-10-02**
------------------------------------

* **Added**:
   + show parameters functions
   + added escape # for function descriptions
