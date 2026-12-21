import {createElement} from "react";
import {LinearSecurityBan} from "../icons/LinearSecurityBan.js";
const styles={linear:LinearSecurityBan};
function Ban({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Ban};
