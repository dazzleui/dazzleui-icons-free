const {createElement}=require("react");
const {LinearHalloweenCandleHolder}=require("../icons/LinearHalloweenCandleHolder.cjs");
const styles={linear:LinearHalloweenCandleHolder};
function CandleHolder({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CandleHolder=CandleHolder;
