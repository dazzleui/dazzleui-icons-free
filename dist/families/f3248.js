import {createElement} from "react";
import {LinearTextFormattingBorderInner} from "../icons/LinearTextFormattingBorderInner.js";
const styles={linear:LinearTextFormattingBorderInner};
function BorderInner({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {BorderInner};
