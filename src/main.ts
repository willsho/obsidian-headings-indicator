import { Plugin } from "obsidian";
import { RangeSetBuilder } from "@codemirror/state";
import {
  Decoration,
  DecorationSet,
  EditorView,
  ViewPlugin,
  ViewUpdate,
  WidgetType
} from "@codemirror/view";

const HEADING_PATTERN = /^(#{1,6})\s+\S/;

class HeadingIndicatorWidget extends WidgetType {
  constructor(private readonly marker: string) {
    super();
  }

  toDOM(): HTMLElement {
    const indicator = document.createElement("span");
    indicator.className = "heading-indicator-widget";

    const marker = document.createElement("span");
    marker.className = "heading-indicator-marker";
    marker.setText(this.marker);
    indicator.appendChild(marker);

    return indicator;
  }

  ignoreEvent(): boolean {
    return true;
  }

  eq(other: HeadingIndicatorWidget): boolean {
    return this.marker === other.marker;
  }
}

function buildHeadingIndicators(view: EditorView): DecorationSet {
  const builder = new RangeSetBuilder<Decoration>();
  const activeLine = view.state.doc.lineAt(view.state.selection.main.head).number;

  for (const { from, to } of view.visibleRanges) {
    let position = from;

    while (position <= to) {
      const line = view.state.doc.lineAt(position);
      const match = line.text.match(HEADING_PATTERN);

      if (match && line.number !== activeLine) {
        builder.add(
          line.from,
          line.from,
          Decoration.widget({
            widget: new HeadingIndicatorWidget(match[1]),
            side: -1
          })
        );
      }

      position = line.to + 1;
    }
  }

  return builder.finish();
}

const headingIndicatorExtension = ViewPlugin.fromClass(
  class {
    decorations: DecorationSet;

    constructor(view: EditorView) {
      this.decorations = buildHeadingIndicators(view);
    }

    update(update: ViewUpdate): void {
      if (
        update.docChanged ||
        update.viewportChanged ||
        update.selectionSet ||
        update.transactions.some((transaction) => transaction.effects.length > 0)
      ) {
        this.decorations = buildHeadingIndicators(update.view);
      }
    }
  },
  {
    decorations: (plugin) => plugin.decorations
  }
);

export default class HeadingsIndicatorPlugin extends Plugin {
  async onload(): Promise<void> {
    this.registerEditorExtension(headingIndicatorExtension);
    this.registerMarkdownPostProcessor((element) => {
      element.addClass("heading-indicator-reading-view");
    });
  }
}
