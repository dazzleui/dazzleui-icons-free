import {createElement} from "react";
import {LinearTextFormattingMenu} from "../icons/LinearTextFormattingMenu.js";
const styles={linear:LinearTextFormattingMenu};
function Menu({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Menu};
