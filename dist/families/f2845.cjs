const {createElement}=require("react");
const {LinearHalloweenToiletPaperBlank}=require("../icons/LinearHalloweenToiletPaperBlank.cjs");
const styles={linear:LinearHalloweenToiletPaperBlank};
function ToiletPaperBlank({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ToiletPaperBlank=ToiletPaperBlank;
