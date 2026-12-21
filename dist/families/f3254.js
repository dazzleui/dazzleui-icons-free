import {createElement} from "react";
import {LinearTextFormattingBorderVertical} from "../icons/LinearTextFormattingBorderVertical.js";
const styles={linear:LinearTextFormattingBorderVertical};
function BorderVertical({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {BorderVertical};
