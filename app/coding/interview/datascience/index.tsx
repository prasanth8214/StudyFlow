import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, LayoutAnimation, Platform, UIManager } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../../../context/ThemeContext';

if (Platform.OS === 'android') {
    if (UIManager.setLayoutAnimationEnabledExperimental) {
        UIManager.setLayoutAnimationEnabledExperimental(true);
    }
}

export default function DataSciencePrepScreen() {
    const router = useRouter();
    const { theme } = useTheme();

    const [expandedId, setExpandedId] = useState<number | null>(null);

    const questions = [
        {
            id: 1,
            question: 'What is the difference between supervised and unsupervised learning?',
            answer: 'Supervised learning trains on labeled data (mapping inputs to outputs), targeting prediction. Unsupervised learning finds patterns in unlabeled data (clustering/associations).',
            details: 'Examples - Supervised: Regression, Classification. Unsupervised: K-Means, PCA.'
        },
        {
            id: 2,
            question: 'What is overfitting, and how do you prevent it?',
            answer: 'Overfitting occurs when a model learns the training data too well, capturing noise instead of the underlying pattern, leading to poor generalization on new data.',
            details: 'Prevention: Cross-validation, Regularization (L1/L2), Early stopping, Pruning trees, More data.'
        },
        {
            id: 3,
            question: 'Explain the Bias-Variance Tradeoff.',
            answer: 'It is the balance between a model\'s ability to capture the true relationship (low bias) and its sensitivity to small fluctuations in the training set (low variance).',
            details: 'High Bias = Underfitting. High Variance = Overfitting. Optimal balance minimizes total error.'
        },
        {
            id: 4,
            question: 'What is a confusion matrix?',
            answer: 'A table used to evaluate the performance of a classification model, displaying True Positives, True Negatives, False Positives (Type I error), and False Negatives (Type II error).',
            details: 'Metrics derived: Accuracy, Precision, Recall, F1 Score.'
        },
        {
            id: 5,
            question: 'How does Random Forest work?',
            answer: 'It is an ensemble learning method that builds multiple decision trees using random subsets of data and features (bagging). The final prediction is made by averaging (regression) or majority voting (classification).',
            details: 'Advantages: Reduces variance compared to a single decision tree, handles non-linear relationships well.'
        },
        {
            id: 6,
            question: 'What are eigenvalues and eigenvectors?',
            answer: 'In linear algebra (and PCA), eigenvectors represent the direction of maximum variance in data, and eigenvalues represent the magnitude of variance in those directions.',
            details: 'Used heavily in Principal Component Analysis (PCA) for dimensionality reduction.'
        },
        {
            id: 7,
            question: 'Explain the difference between L1 (Lasso) and L2 (Ridge) regularization.',
            answer: 'L1 adds the absolute value of coefficients as a penalty, encouraging sparsity (feature selection). L2 adds the squared magnitude, keeping all features but shrinking their coefficients.',
            details: 'Elastic Net combines both L1 and L2 penalties.'
        },
        {
            id: 8,
            question: 'What is Cross-Validation?',
            answer: 'A resampling procedure used to evaluate machine learning models on a limited data sample. The dataset is divided into \'k\' folds, training on k-1 folds and testing on the remaining fold, repeating k times.',
            details: 'Most common method: k-fold cross-validation.'
        },
        {
            id: 9,
            question: 'What is the Central Limit Theorem?',
            answer: 'The CLT states that the sampling distribution of the sample mean approaches a normal distribution as the sample size gets larger, regardless of the population\'s distribution.',
            details: 'Crucial for hypothesis testing and confidence intervals in inferential statistics.'
        },
        {
            id: 10,
            question: 'What is p-value?',
            answer: 'The probability of obtaining test results at least as extreme as the results actually observed, under the assumption that the null hypothesis is correct.',
            details: 'A small p-value (typically <= 0.05) indicates strong evidence against the null hypothesis.'
        }
    ];

    const toggleExpand = (id: number) => {
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        setExpandedId(expandedId === id ? null : id);
    };

    const styles = StyleSheet.create({
        container: {
            flex: 1,
            backgroundColor: theme.background,
        },
        header: {
            paddingTop: 60,
            paddingHorizontal: 24,
            paddingBottom: 24,
            backgroundColor: theme.card,
        },
        headerTitle: {
            fontSize: 28,
            fontWeight: 'bold',
            color: theme.text,
        },
        list: {
            padding: 24,
        },
        card: {
            backgroundColor: theme.card,
            borderRadius: 16,
            padding: 20,
            marginBottom: 16,
            borderWidth: 1,
            borderColor: theme.border,
        },
        questionRow: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
        },
        questionText: {
            fontSize: 16,
            fontWeight: 'bold',
            color: theme.text,
            flex: 1,
            marginRight: 16,
        },
        answerContainer: {
            marginTop: 16,
            paddingTop: 16,
            borderTopWidth: 1,
            borderTopColor: theme.border,
        },
        answerText: {
            fontSize: 14,
            color: theme.text,
            lineHeight: 22,
        },
        detailsContainer: {
            marginTop: 12,
            padding: 12,
            backgroundColor: theme.input,
            borderRadius: 8,
        },
        detailsText: {
            fontSize: 13,
            color: theme.textSecondary,
            fontFamily: 'monospace',
        }
    });

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={{ marginBottom: 16 }}>
                    <Ionicons name="arrow-back" size={24} color={theme.text} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Data Science Theory</Text>
            </View>

            <ScrollView contentContainerStyle={styles.list}>
                {questions.map((q) => (
                    <TouchableOpacity key={q.id} style={styles.card} onPress={() => toggleExpand(q.id)} activeOpacity={0.8}>
                        <View style={styles.questionRow}>
                            <Text style={styles.questionText}>{q.id}. {q.question}</Text>
                            <Ionicons name={expandedId === q.id ? "chevron-up" : "chevron-down"} size={20} color={theme.textSecondary} />
                        </View>
                        {expandedId === q.id && (
                            <View style={styles.answerContainer}>
                                <Text style={styles.answerText}>{q.answer}</Text>
                                <View style={styles.detailsContainer}>
                                    <Text style={styles.detailsText}>{q.details}</Text>
                                </View>
                            </View>
                        )}
                    </TouchableOpacity>
                ))}
            </ScrollView>
        </View>
    );
}
