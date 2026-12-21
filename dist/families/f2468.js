import {createElement} from "react";
import {LinearEditingGridSearch} from "../icons/LinearEditingGridSearch.js";
const styles={linear:LinearEditingGridSearch};
function GridSearch({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {GridSearch};
