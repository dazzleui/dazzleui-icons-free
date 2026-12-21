import {createElement} from "react";
import {LinearAlertHexagonExclamation} from "../icons/LinearAlertHexagonExclamation.js";
const styles={linear:LinearAlertHexagonExclamation};
function HexagonExclamation({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {HexagonExclamation};
