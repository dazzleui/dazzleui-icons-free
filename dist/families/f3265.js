import {createElement} from "react";
import {LinearTextFormattingEnglishToChinese} from "../icons/LinearTextFormattingEnglishToChinese.js";
const styles={linear:LinearTextFormattingEnglishToChinese};
function EnglishToChinese({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {EnglishToChinese};
