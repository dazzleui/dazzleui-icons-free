const {createElement}=require("react");
const {LinearCodingBracketsRound}=require("../icons/LinearCodingBracketsRound.cjs");
const styles={linear:LinearCodingBracketsRound};
function BracketsRound({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.BracketsRound=BracketsRound;
