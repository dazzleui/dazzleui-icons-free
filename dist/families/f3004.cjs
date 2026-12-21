const {createElement}=require("react");
const {LinearMoneyBitcoinCircle}=require("../icons/LinearMoneyBitcoinCircle.cjs");
const styles={linear:LinearMoneyBitcoinCircle};
function BitcoinCircle({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.BitcoinCircle=BitcoinCircle;
