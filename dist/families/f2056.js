import {createElement} from "react";
import {LinearBusinessTags} from "../icons/LinearBusinessTags.js";
const styles={linear:LinearBusinessTags};
function Tags({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Tags};
