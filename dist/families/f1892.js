import {createElement} from "react";
import {LinearArrowsSubdirectory} from "../icons/LinearArrowsSubdirectory.js";
const styles={linear:LinearArrowsSubdirectory};
function Subdirectory({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Subdirectory};
