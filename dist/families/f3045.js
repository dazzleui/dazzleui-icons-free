import {createElement} from "react";
import {LinearMoneyMoneyCheckPen} from "../icons/LinearMoneyMoneyCheckPen.js";
const styles={linear:LinearMoneyMoneyCheckPen};
function MoneyCheckPen({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MoneyCheckPen};
