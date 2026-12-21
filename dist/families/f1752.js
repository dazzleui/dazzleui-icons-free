import {createElement} from "react";
import {LinearArrowsArrowDown19} from "../icons/LinearArrowsArrowDown19.js";
const styles={linear:LinearArrowsArrowDown19};
function ArrowDown19({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ArrowDown19};
