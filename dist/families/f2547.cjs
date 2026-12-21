const {createElement}=require("react");
const {LinearEducationAwardAlt}=require("../icons/LinearEducationAwardAlt.cjs");
const styles={linear:LinearEducationAwardAlt};
function AwardAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.AwardAlt=AwardAlt;
