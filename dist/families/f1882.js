import {createElement} from "react";
import {LinearArrowsRepeatAlt} from "../icons/LinearArrowsRepeatAlt.js";
const styles={linear:LinearArrowsRepeatAlt};
function RepeatAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {RepeatAlt};
