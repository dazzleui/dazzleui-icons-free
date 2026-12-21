const {createElement}=require("react");
const {LinearMoneyCoins}=require("../icons/LinearMoneyCoins.cjs");
const styles={linear:LinearMoneyCoins};
function Coins({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Coins=Coins;
