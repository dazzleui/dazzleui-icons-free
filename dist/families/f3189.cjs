const {createElement}=require("react");
const {LinearShapesDiceTwo}=require("../icons/LinearShapesDiceTwo.cjs");
const styles={linear:LinearShapesDiceTwo};
function DiceTwo({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.DiceTwo=DiceTwo;
