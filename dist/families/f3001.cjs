const {createElement}=require("react");
const {LinearMoneyAustralSign}=require("../icons/LinearMoneyAustralSign.cjs");
const styles={linear:LinearMoneyAustralSign};
function AustralSign({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.AustralSign=AustralSign;
