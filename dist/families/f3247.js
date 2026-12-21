import {createElement} from "react";
import {LinearTextFormattingBorderHorizontal} from "../icons/LinearTextFormattingBorderHorizontal.js";
const styles={linear:LinearTextFormattingBorderHorizontal};
function BorderHorizontal({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {BorderHorizontal};
