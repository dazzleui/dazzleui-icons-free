import {createElement} from "react";
import {LinearTextFormattingTableLayout} from "../icons/LinearTextFormattingTableLayout.js";
const styles={linear:LinearTextFormattingTableLayout};
function TableLayout({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {TableLayout};
