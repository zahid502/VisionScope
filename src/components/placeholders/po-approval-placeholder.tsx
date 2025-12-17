import React from 'react';
import {StyleSheet, View} from 'react-native';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
import {colors} from '../../constants';

//-----------------------------------
const arr = [1, 2, 3, 4, 5];
//-----------------------------------

const PoApprovalPlaceholder = () => {
  return (
    <View style={styles.container}>
      {arr.map((_, index) => (
        <View key={index} style={styles.cardContainer}>
          <SkeletonPlaceholder
            speed={700}
            highlightColor={colors.highlightColor}
            backgroundColor={colors.skeletonBackground}>
            {/* Content Container - matches POApprovalItem structure */}
            <View style={styles.contentContainer}>
              {/* Left Section */}
              <View style={styles.leftSection}>
                {/* Header Row - PO Number + Status */}
                <View style={styles.headerRow}>
                  {/* PO Number */}
                  <View style={styles.poNumberPlaceholder} />
                  {/* Status Badge */}
                  <View style={styles.statusPlaceholder} />
                </View>
                {/* Requester Name */}
                <View style={styles.requesterPlaceholder} />
                {/* Details */}
                <View style={styles.detailsPlaceholder} />
              </View>
              {/* Right Section - Icon */}
              <View style={styles.iconPlaceholder} />
            </View>
          </SkeletonPlaceholder>
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 15,
  },
  cardContainer: {
    width: '100%',
    padding: 15,
    backgroundColor: colors.white,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.lightBorder,
    marginBottom: 12,
  },
  contentContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  leftSection: {
    flex: 1,
    marginRight: 12,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  poNumberPlaceholder: {
    width: '35%',
    height: 16,
    borderRadius: 4,
    marginRight: 6,
  },
  statusPlaceholder: {
    width: '15%',
    height: 17,
    borderRadius: 10,
  },
  requesterPlaceholder: {
    width: '50%',
    height: 14,
    borderRadius: 4,
    marginBottom: 6,
  },
  detailsPlaceholder: {
    width: '70%',
    height: 14,
    borderRadius: 4,
  },
  iconPlaceholder: {
    width: 26,
    height: 26,
    borderRadius: 5,
  },
});

export default PoApprovalPlaceholder;
