import {createElement} from "react";
import {LinearMoneyTally} from "../icons/LinearMoneyTally.js";
const styles={linear:LinearMoneyTally};
function Tally({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Tally};
