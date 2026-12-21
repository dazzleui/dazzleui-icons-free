const {createElement}=require("react");
const {LinearBusinessPresentationScreen}=require("../icons/LinearBusinessPresentationScreen.cjs");
const styles={linear:LinearBusinessPresentationScreen};
function PresentationScreen({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.PresentationScreen=PresentationScreen;
