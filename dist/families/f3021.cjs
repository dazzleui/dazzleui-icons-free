const {createElement}=require("react");
const {LinearMoneyCoinVertical}=require("../icons/LinearMoneyCoinVertical.cjs");
const styles={linear:LinearMoneyCoinVertical};
function CoinVertical({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CoinVertical=CoinVertical;
