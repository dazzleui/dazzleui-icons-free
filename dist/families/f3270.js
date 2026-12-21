import {createElement} from "react";
import {LinearTextFormattingFontCase} from "../icons/LinearTextFormattingFontCase.js";
const styles={linear:LinearTextFormattingFontCase};
function FontCase({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {FontCase};
