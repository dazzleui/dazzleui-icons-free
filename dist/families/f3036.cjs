const {createElement}=require("react");
const {LinearMoneyDongSign}=require("../icons/LinearMoneyDongSign.cjs");
const styles={linear:LinearMoneyDongSign};
function DongSign({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.DongSign=DongSign;
