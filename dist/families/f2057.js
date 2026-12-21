import {createElement} from "react";
import {LinearBusinessThumbtack} from "../icons/LinearBusinessThumbtack.js";
const styles={linear:LinearBusinessThumbtack};
function Thumbtack({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Thumbtack};
