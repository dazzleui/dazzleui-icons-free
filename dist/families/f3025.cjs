const {createElement}=require("react");
const {LinearMoneyColonSign}=require("../icons/LinearMoneyColonSign.cjs");
const styles={linear:LinearMoneyColonSign};
function ColonSign({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ColonSign=ColonSign;
