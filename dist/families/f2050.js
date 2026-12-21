import {createElement} from "react";
import {LinearBusinessSquarePhone} from "../icons/LinearBusinessSquarePhone.js";
const styles={linear:LinearBusinessSquarePhone};
function SquarePhone({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {SquarePhone};
