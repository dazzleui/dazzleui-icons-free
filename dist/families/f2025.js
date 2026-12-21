import {createElement} from "react";
import {LinearBusinessNotebook} from "../icons/LinearBusinessNotebook.js";
const styles={linear:LinearBusinessNotebook};
function Notebook({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Notebook};
