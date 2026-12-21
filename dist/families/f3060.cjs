const {createElement}=require("react");
const {LinearMoneyTurkishLiraSign}=require("../icons/LinearMoneyTurkishLiraSign.cjs");
const styles={linear:LinearMoneyTurkishLiraSign};
function TurkishLiraSign({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.TurkishLiraSign=TurkishLiraSign;
