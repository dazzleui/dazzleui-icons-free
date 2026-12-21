const {createElement}=require("react");
const {LinearShapesDiceOne}=require("../icons/LinearShapesDiceOne.cjs");
const styles={linear:LinearShapesDiceOne};
function DiceOne({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.DiceOne=DiceOne;
