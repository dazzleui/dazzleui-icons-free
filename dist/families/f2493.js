import {createElement} from "react";
import {LinearEditingPaintbrushAlt} from "../icons/LinearEditingPaintbrushAlt.js";
const styles={linear:LinearEditingPaintbrushAlt};
function PaintbrushAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {PaintbrushAlt};
