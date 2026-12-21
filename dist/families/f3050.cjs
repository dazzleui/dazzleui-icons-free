const {createElement}=require("react");
const {LinearMoneyMoneybag}=require("../icons/LinearMoneyMoneybag.cjs");
const styles={linear:LinearMoneyMoneybag};
function Moneybag({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Moneybag=Moneybag;
