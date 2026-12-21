const {createElement}=require("react");
const {LinearShapesBallPile}=require("../icons/LinearShapesBallPile.cjs");
const styles={linear:LinearShapesBallPile};
function BallPile({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.BallPile=BallPile;
