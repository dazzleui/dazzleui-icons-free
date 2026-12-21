const {createElement}=require("react");
const {LinearMoneyCoinFront}=require("../icons/LinearMoneyCoinFront.cjs");
const styles={linear:LinearMoneyCoinFront};
function CoinFront({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CoinFront=CoinFront;
