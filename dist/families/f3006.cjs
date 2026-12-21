const {createElement}=require("react");
const {LinearMoneyCashRegister}=require("../icons/LinearMoneyCashRegister.cjs");
const styles={linear:LinearMoneyCashRegister};
function CashRegister({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CashRegister=CashRegister;
