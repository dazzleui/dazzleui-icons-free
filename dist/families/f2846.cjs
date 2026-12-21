const {createElement}=require("react");
const {LinearHalloweenToiletPaperDots}=require("../icons/LinearHalloweenToiletPaperDots.cjs");
const styles={linear:LinearHalloweenToiletPaperDots};
function ToiletPaperDots({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ToiletPaperDots=ToiletPaperDots;
