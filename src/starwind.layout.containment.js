// sw-containment.js
import {
  applyProp,
  applyVar,
  createStarwindElement,
  defineElement,
} from "./starwind.elements.util.js";

/*
  This element benefits from JS because attribute values can directly set
  the containment properties without needing a CSS modifiers module.

  Attributes:
    contain="content|layout|paint|strict|..."
    content-visibility="auto|hidden|visible"
    contain-intrinsic-size="800px" (JS maps to a CSS variable used by CSS)
*/
class SwContainmentLayout extends createStarwindElement({
  contain: { prop: "contain", type: "raw" },
  "content-visibility": { prop: "content-visibility", type: "raw" },
  "contain-intrinsic-size": {
    var: "--sw-containment-contain-intrinsic-size",
    type: "raw",
  },
}) {
  connectedCallback() {
    if (!this.style.containerType) {
      this.style.containerType = "inline-size";
    }

    super.connectedCallback();

    // If contain-intrinsic-size is present, also set the actual property.
    const cis = this.getAttribute("contain-intrinsic-size");
    if (cis != null && String(cis).trim() !== "") {
      applyProp(this, "contain-intrinsic-size", String(cis).trim());
      applyVar(
        this,
        "--sw-containment-contain-intrinsic-size",
        String(cis).trim(),
      );
    }
  }

  attributeChangedCallback(name, oldValue, newValue) {
    super.attributeChangedCallback(name, oldValue, newValue);

    if (name === "contain-intrinsic-size") {
      const v = newValue == null ? "" : String(newValue).trim();
      applyProp(this, "contain-intrinsic-size", v);
      applyVar(this, "--sw-containment-contain-intrinsic-size", v);
    }
  }
}

export function defineSwContainment() {
  defineElement("sw-containment", SwContainmentLayout);
}
