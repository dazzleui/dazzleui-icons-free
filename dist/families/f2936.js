import {createElement} from "react";
import {LinearMapsSearch} from "../icons/LinearMapsSearch.js";
const styles={linear:LinearMapsSearch};
function Search({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Search};
