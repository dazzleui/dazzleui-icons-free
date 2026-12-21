const {createElement}=require("react");
const {LinearBusinessSquarePhone}=require("../icons/LinearBusinessSquarePhone.cjs");
const styles={linear:LinearBusinessSquarePhone};
function SquarePhone({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.SquarePhone=SquarePhone;
