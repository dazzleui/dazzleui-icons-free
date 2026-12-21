const {createElement}=require("react");
const {LinearMoneyCoinAlt}=require("../icons/LinearMoneyCoinAlt.cjs");
const styles={linear:LinearMoneyCoinAlt};
function CoinAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CoinAlt=CoinAlt;
