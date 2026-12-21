import {createElement} from "react";
import {LinearBusinessFileCv} from "../icons/LinearBusinessFileCv.js";
const styles={linear:LinearBusinessFileCv};
function FileCv({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {FileCv};
