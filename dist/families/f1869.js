import {createElement} from "react";
import {LinearArrowsMove} from "../icons/LinearArrowsMove.js";
const styles={linear:LinearArrowsMove};
function Move({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Move};
