import {createElement} from "react";
import {LinearMoneyWonSign} from "../icons/LinearMoneyWonSign.js";
const styles={linear:LinearMoneyWonSign};
function WonSign({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {WonSign};
