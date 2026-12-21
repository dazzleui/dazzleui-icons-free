import {createElement} from "react";
import {LinearTextFormattingFilterSlash} from "../icons/LinearTextFormattingFilterSlash.js";
const styles={linear:LinearTextFormattingFilterSlash};
function FilterSlash({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {FilterSlash};
