import {createElement} from "react";
import {LinearMoneyCircleDollar} from "../icons/LinearMoneyCircleDollar.js";
const styles={linear:LinearMoneyCircleDollar};
function CircleDollar({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CircleDollar};
