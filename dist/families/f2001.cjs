const {createElement}=require("react");
const {LinearBuildingsVihara}=require("../icons/LinearBuildingsVihara.cjs");
const styles={linear:LinearBuildingsVihara};
function Vihara({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Vihara=Vihara;
