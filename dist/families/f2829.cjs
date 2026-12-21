const {createElement}=require("react");
const {LinearHalloweenHatWizard}=require("../icons/LinearHalloweenHatWizard.cjs");
const styles={linear:LinearHalloweenHatWizard};
function HatWizard({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.HatWizard=HatWizard;
