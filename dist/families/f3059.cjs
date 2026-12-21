const {createElement}=require("react");
const {LinearMoneyTughrikSign}=require("../icons/LinearMoneyTughrikSign.cjs");
const styles={linear:LinearMoneyTughrikSign};
function TughrikSign({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.TughrikSign=TughrikSign;
