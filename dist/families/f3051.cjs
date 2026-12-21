const {createElement}=require("react");
const {LinearMoneyPoundCircle}=require("../icons/LinearMoneyPoundCircle.cjs");
const styles={linear:LinearMoneyPoundCircle};
function PoundCircle({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.PoundCircle=PoundCircle;
