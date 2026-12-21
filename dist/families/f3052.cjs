const {createElement}=require("react");
const {LinearMoneyPoundSign}=require("../icons/LinearMoneyPoundSign.cjs");
const styles={linear:LinearMoneyPoundSign};
function PoundSign({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.PoundSign=PoundSign;
