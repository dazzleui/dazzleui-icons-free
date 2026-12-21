const {createElement}=require("react");
const {LinearFilmVideoCircleMicrophone}=require("../icons/LinearFilmVideoCircleMicrophone.cjs");
const styles={linear:LinearFilmVideoCircleMicrophone};
function CircleMicrophone({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CircleMicrophone=CircleMicrophone;
