const {createElement}=require("react");
const {LinearMoneyTengeSign}=require("../icons/LinearMoneyTengeSign.cjs");
const styles={linear:LinearMoneyTengeSign};
function TengeSign({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.TengeSign=TengeSign;
